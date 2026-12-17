function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 46.62.212.153:1080",
        "SOCKS 67.205.161.254:9050",
        "SOCKS 193.43.104.206:1080",
        "SOCKS 47.238.236.151:5555",
        "SOCKS 116.104.55.217:1079",
        "SOCKS 188.127.251.239:1080",
        "SOCKS 49.82.52.72:8989",
        "SOCKS 23.142.36.209:1080",
        "SOCKS 47.90.167.27:443",
        "SOCKS 45.74.31.25:5185",
        "SOCKS 42.114.2.230:20001",
        "SOCKS 185.192.246.162:1080",
        "SOCKS 103.197.241.209:1080",
        "SOCKS 5.39.34.87:60000",
        "SOCKS 103.18.78.156:1080",
        "SOCKS 178.16.53.25:1081",
        "SOCKS 190.229.64.252:443",
        "SOCKS 31.58.79.221:1443",
        "SOCKS 150.107.245.61:1080",
        "SOCKS 128.199.104.190:41354",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}