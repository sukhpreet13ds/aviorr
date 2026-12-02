<?php
require_once __DIR__ . '/cors.php';
require_once __DIR__ . '/../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];

function handle_upload_file($file) {
    if (!isset($file['tmp_name']) || !is_uploaded_file($file['tmp_name'])) {
        return null;
    }
    $ext = pathinfo($file['name'], PATHINFO_EXTENSION) ?: 'png';
    $safeName = uniqid('prod_', true) . '.' . preg_replace('/[^a-zA-Z0-9]/', '', $ext);
    $dest = UPLOAD_DIR . '/' . $safeName;
    if (move_uploaded_file($file['tmp_name'], $dest)) {
        return '/uploads/' . $safeName;
    }
    return null;
}

if ($method === 'GET') {
    $products = read_mock_json('products.json', []);
    $slug = $_GET['slug'] ?? null;
    if ($slug) {
        foreach ($products as $p) {
            if ($p['slug'] === $slug) {
                json_response(['product' => $p]);
            }
        }
        json_response(['error' => 'Product not found'], 404);
    }
    json_response(['products' => $products]);
}

if ($method === 'POST') {
    $products = read_mock_json('products.json', []);
    $isMultipart = !empty($_POST) || !empty($_FILES);
    $body = $isMultipart ? $_POST : get_json_input();

    $title = trim($body['name'] ?? '');
    if (!$title) {
        json_response(['error' => 'Product title is required'], 400);
    }

    $id = 'av' . substr((string)time(), -4) . rand(10, 99);
    $slugBase = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
    $slug = $slugBase . '-' . $id;

    // Main image: uploaded file OR URL
    $mainImage = trim($body['imageUrl'] ?? '');
    if (!empty($_FILES['mainImage'])) {
        $uploaded = handle_upload_file($_FILES['mainImage']);
        if ($uploaded) $mainImage = $uploaded;
    }
    if (!$mainImage) {
        $mainImage = '/assets/productnew.jpg';
    }

    // Gallery: main + mini uploads + mini URLs
    $gallery = [$mainImage];
    if (!empty($_FILES['miniImages']['name']) && is_array($_FILES['miniImages']['name'])) {
        $count = count($_FILES['miniImages']['name']);
        for ($i = 0; $i < $count; $i++) {
            $single = [
                'name' => $_FILES['miniImages']['name'][$i],
                'tmp_name' => $_FILES['miniImages']['tmp_name'][$i],
            ];
            $u = handle_upload_file($single);
            if ($u) $gallery[] = $u;
        }
    }
    $miniUrls = $body['miniImageUrls'] ?? [];
    if (is_string($miniUrls)) {
        $miniUrls = json_decode($miniUrls, true) ?: [];
    }
    foreach ($miniUrls as $url) {
        $u = trim((string)$url);
        if ($u) $gallery[] = $u;
    }

    $price = (float)($body['price'] ?? 0);
    $orig = (float)($body['originalPrice'] ?? $price);
    $pct = ($orig > 0 && $orig > $price) ? round((($orig - $price) / $orig) * 100) : 0;

    $newProduct = [
        'id' => $id,
        'slug' => $slug,
        'name' => strtoupper($title),
        'category' => $body['category'] ?? 'Car Diffusers',
        'notes' => ($body['category'] ?? 'CAR DIFFUSERS') . ' | ALLDAY | UNISEX',
        'rating' => (string)($body['rating'] ?? '4.5'),
        'reviewCount' => 1,
        'price' => $price,
        'originalPrice' => $orig,
        'discountLabel' => $pct > 0 ? "{$pct}% OFF" : ($body['offerLine'] ?? ''),
        'offerLine' => $body['offerLine'] ?? '',
        'image' => $mainImage,
        'gallery' => array_values(array_unique($gallery)),
        'sizes' => is_string($body['sizes'] ?? null) ? json_decode($body['sizes'], true) : ($body['sizes'] ?? []),
        'description' => $body['description'] ?? '',
        'bullets' => is_string($body['bullets'] ?? null) ? json_decode($body['bullets'], true) : ($body['bullets'] ?? []),
        'specs' => is_string($body['specs'] ?? null) ? json_decode($body['specs'], true) : ($body['specs'] ?? []),
        'stock' => (int)($body['stock'] ?? 50),
        'soldQty' => 0,
        'enableReview' => filter_var($body['enableReview'] ?? true, FILTER_VALIDATE_BOOLEAN),
        'isFeatured' => filter_var($body['isFeatured'] ?? false, FILTER_VALIDATE_BOOLEAN),
        'isPopular' => filter_var($body['isPopular'] ?? false, FILTER_VALIDATE_BOOLEAN),
        'status' => $body['status'] ?? 'Active',
        'reviews' => [],
    ];

    array_unshift($products, $newProduct);
    write_mock_json('products.json', $products);
    json_response(['product' => $newProduct], 201);
}

if ($method === 'PATCH' || $method === 'PUT') {
    $body = get_json_input();
    $id = $body['id'] ?? null;
    if (!$id) json_response(['error' => 'Product ID required'], 400);

    $products = read_mock_json('products.json', []);
    foreach ($products as &$p) {
        if ($p['id'] === $id) {
            foreach ($body as $k => $v) {
                if ($k !== 'id') $p[$k] = $v;
            }
            write_mock_json('products.json', $products);
            json_response(['product' => $p]);
        }
    }
    json_response(['error' => 'Product not found'], 404);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? (get_json_input()['id'] ?? null);
    if (!$id) json_response(['error' => 'Product ID required'], 400);

    $products = read_mock_json('products.json', []);
    $filtered = array_values(array_filter($products, fn($p) => $p['id'] !== $id));
    write_mock_json('products.json', $filtered);
    json_response(['deleted' => true]);
}
