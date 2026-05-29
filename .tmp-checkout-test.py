import json
import urllib.request

login_data = json.dumps({'username': 'admin', 'password': 'admin123'}).encode()
login_req = urllib.request.Request('http://127.0.0.1:8000/api/login', data=login_data, headers={'Content-Type': 'application/json'}, method='POST')
login_resp = urllib.request.urlopen(login_req)
token = json.loads(login_resp.read())['token']

# reuse a known order id from earlier successful create
order_id = 9
payload = json.dumps({'status': 'completed'}).encode()
order_req = urllib.request.Request(
    f'http://127.0.0.1:8000/api/orders/{order_id}',
    data=payload,
    headers={
        'Authorization': f'Bearer {token}',
        'Content-Type': 'application/ld+json',
        'Accept': 'application/ld+json, application/json'
    },
    method='PUT'
)

try:
    resp = urllib.request.urlopen(order_req)
    print(resp.status)
    print(resp.read().decode())
except Exception as e:
    print(type(e).__name__)
    if hasattr(e, 'read'):
        print(e.read().decode())
    else:
        print(str(e))
