<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\UserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_admin_user_is_seeded(): void
    {
        $this->seed(UserSeeder::class);

        $this->assertDatabaseHas('users', [
            'email' => 'admin@example.com',
            'name' => 'Admin',
        ]);

        $admin = User::where('email', 'admin@example.com')->firstOrFail();

        $this->assertTrue(Hash::check('password', $admin->password));
    }

    public function test_the_spa_shell_is_rendered_on_the_root_route(): void
    {
        $this->withoutVite()
            ->get('/')
            ->assertOk()
            ->assertSee('id="app"', false);
    }

    public function test_the_spa_shell_is_rendered_on_the_login_route(): void
    {
        $this->withoutVite()
            ->get('/login')
            ->assertOk()
            ->assertSee('id="app"', false);
    }

    public function test_the_sanctum_csrf_cookie_route_is_not_caught_by_the_spa_fallback(): void
    {
        $this->getJson('/sanctum/csrf-cookie')->assertNoContent();
    }

    public function test_a_user_can_login_with_valid_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $response = $this->postJson('/login', [
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.email', 'admin@example.com')
            ->assertJsonMissingPath('data.password');

        $this->assertAuthenticatedAs($user);
    }

    public function test_a_user_cannot_login_with_invalid_credentials(): void
    {
        User::factory()->create(['email' => 'admin@example.com']);

        $this->postJson('/login', [
            'email' => 'admin@example.com',
            'password' => 'wrong-password',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('email');

        $this->assertGuest();
    }

    public function test_login_requires_an_email_and_password(): void
    {
        $this->postJson('/login', [])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['email', 'password']);
    }

    public function test_the_me_endpoint_requires_authentication(): void
    {
        $this->getJson('/api/me')->assertUnauthorized();
    }

    public function test_the_me_endpoint_returns_the_authenticated_user(): void
    {
        $user = User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $this->postJson('/login', [
            'email' => 'admin@example.com',
            'password' => 'password',
        ])->assertOk();

        // The Referer header makes Sanctum treat the request as a stateful
        // first-party SPA request, so the session cookie is used.
        $this->withHeader('Referer', 'http://localhost')
            ->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonPath('data.email', 'admin@example.com')
            ->assertJsonMissingPath('data.password');
    }

    public function test_a_user_can_logout(): void
    {
        User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $this->postJson('/login', [
            'email' => 'admin@example.com',
            'password' => 'password',
        ])->assertOk();

        $this->postJson('/logout')
            ->assertOk()
            ->assertJsonPath('message', 'Je bent uitgelogd.');

        $this->assertGuest();

        $this->withHeader('Referer', 'http://localhost')
            ->getJson('/api/me')
            ->assertUnauthorized();
    }
}
