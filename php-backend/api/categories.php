<?php
require_once __DIR__ . '/cors.php';
require_once __DIR__ . '/../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];
$defaultCats = ['Car Diffusers', 'Fragrances'];

if ($method === 'GET') {
    json_response(['categories' => read_mock_json('categories.json', $defaultCats)]);
}

if ($method === 'POST') {
    $body = get_json_input();
    $name = trim($body['name'] ?? '');
    if (!$name) json_response(['error' => 'Category name required'], 400);
    $cats = read_mock_json('categories.json', $defaultCats);
    if (!in_array($name, $cats, true)) {
        $cats[] = $name;
        write_mock_json('categories.json', $cats);
    }
    json_response(['categories' => $cats], 201);
}
