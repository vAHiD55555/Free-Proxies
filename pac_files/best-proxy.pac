function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 104.194.132.112:9053",
        "SOCKS 174.138.165.203:62299",
        "SOCKS 45.74.31.47:8731",
        "SOCKS 95.84.138.145:1080",
        "SOCKS 47.251.87.199:4443",
        "SOCKS 192.3.7.110:1080",
        "SOCKS 110.235.247.154:1080",
        "SOCKS 69.174.54.125:10686",
        "SOCKS 66.59.197.62:4000",
        "SOCKS 166.1.90.109:1080",
        "SOCKS 195.170.193.170:10808",
        "SOCKS 151.59.125.200:1080",
        "SOCKS 103.181.163.77:1090",
        "SOCKS 154.72.204.78:8080",
        "SOCKS 213.35.122.117:1080",
        "SOCKS 178.16.53.25:10808",
        "SOCKS 47.80.16.177:1080",
        "SOCKS 188.244.117.60:9050",
        "SOCKS 69.174.54.8:10815",
        "SOCKS 91.124.209.231:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}