function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 187.251.233.237:1080",
        "SOCKS 141.98.190.7:9050",
        "SOCKS 161.97.153.238:9050",
        "SOCKS 91.208.42.2:7890",
        "SOCKS 95.55.250.253:1080",
        "SOCKS 107.191.47.162:1081",
        "SOCKS 69.174.54.74:12565",
        "SOCKS 50.222.120.243:1080",
        "SOCKS 27.110.168.74:1080:Philippines",
        "SOCKS 46.183.21.158:4444",
        "SOCKS 200.170.200.106:1080",
        "SOCKS 185.215.54.66:3629:Armenia",
        "SOCKS 123.253.63.106:1163",
        "SOCKS 148.230.240.83:1080",
        "SOCKS 87.255.241.149:1080",
        "SOCKS 221.176.85.227:1080",
        "SOCKS 64.90.10.204:1080",
        "SOCKS 185.248.138.205:1080",
        "SOCKS 139.84.141.51:1081",
        "SOCKS 69.87.204.62:20155",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}