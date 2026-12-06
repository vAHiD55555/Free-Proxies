function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 103.11.76.177:10808",
        "SOCKS 145.220.227.185:8118",
        "SOCKS 47.92.152.43:8443",
        "SOCKS 104.219.55.50:40001",
        "SOCKS 89.113.24.30:1080",
        "SOCKS 151.243.208.159:1080",
        "SOCKS 31.59.120.33:8080",
        "SOCKS 149.104.4.88:10809",
        "SOCKS 147.92.32.3:10800",
        "SOCKS 94.183.206.215:1080",
        "SOCKS 222.184.87.244:8989",
        "SOCKS 122.117.199.97:1080",
        "SOCKS 88.151.197.210:40001",
        "SOCKS 222.129.32.188:57114",
        "SOCKS 31.58.247.202:1080",
        "SOCKS 202.4.115.232:9090",
        "SOCKS 69.174.54.148:17055",
        "SOCKS 185.254.198.155:1080",
        "SOCKS 112.94.4.172:10808",
        "SOCKS 158.173.216.46:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}