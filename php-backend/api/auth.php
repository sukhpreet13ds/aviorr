<?php
require_once __DIR__ . '/cors.php';
require_once __DIR__ . '/../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];
$body = get_json_input();
$action = $body['action'] ?? ($_GET['action'] ?? '');

if ($method === 'POST' && $action === 'register') {
    $users = read_mock_json('users.json', []);
    $email = strtolower(trim($body['email'] ?? ''));
    if (!$email || empty($body['password'])) {
        json_response(['error' => 'Email and password are required'], 400);
    }
    foreach ($users as $u) {
        if (strtolower($u['email']) === $email) {
            json_response(['error' => 'Email is already registered'], 409);
        }
    }
    $newUser = [
        'id' => 'CUST-' . rand(100, 999),
        'firstName' => $body['firstName'] ?? '',
        'lastName' => $body['lastName'] ?? '',
        'email' => $email,
        'countryCode' => $body['countryCode'] ?? '+971',
        'phone' => $body['phone'] ?? '',
        'country' => $body['country'] ?? 'United Arab Emirates',
        'city' => $body['city'] ?? '',
        'zipCode' => $body['zipCode'] ?? '',
        'fullAddress' => $body['fullAddress'] ?? '',
        'passwordHash' => password_hash($body['password'], PASSWORD_BCRYPT),
        'ordersCount' => 0,
        'totalSpent' => 0,
    ];
    $users[] = $newUser;
    write_mock_json('users.json', $users);
    unset($newUser['passwordHash']);
    json_response(['user' => $newUser], 201);
}

if ($method === 'POST' && $action === 'login') {
    $users = read_mock_json('users.json', []);
    $email = strtolower(trim($body['email'] ?? ''));
    $pass = $body['password'] ?? '';
    foreach ($users as $u) {
        if (strtolower($u['email']) === $email && password_verify($pass, $u['passwordHash'])) {
            unset($u['passwordHash']);
            json_response(['user' => $u]);
        }
    }
    json_response(['error' => 'Invalid email or password'], 401);
}

if ($method === 'POST' && $action === 'admin_login') {
    $email = trim($body['email'] ?? '');
    $pass = $body['password'] ?? '';
    if ($email === 'aviorr@gmail.com' && $pass === 'aviorr$1234') {
        json_response(['admin' => ['email' => $email, 'role' => 'admin']]);
    }
    json_response(['error' => 'Invalid admin credentials'], 401);
}

if ($method === 'GET' && $action === 'customers') {
    $users = read_mock_json('users.json', []);
    $safe = array_map(function ($u) {
        unset($u['passwordHash']);
        return $u;
    }, $users);
    json_response(['customers' => $safe]);
}

json_response(['error' => 'Unsupported auth action'], 400);
