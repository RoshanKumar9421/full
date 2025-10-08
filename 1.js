//Curl the same exact request as browser (include headers/cookies). Example:
curl -v -X POST 'https://api.example.com/endpoint' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <token>' \
  --data '{"foo":"bar"}'
