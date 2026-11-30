<?php
declare(strict_types=1);

function respond(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

header('Content-Type: application/json');
header('Cache-Control: no-store');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Use POST.']);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415, ['error' => 'Send JSON.']);
}
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) respond(400, ['error' => 'Invalid JSON.']);
