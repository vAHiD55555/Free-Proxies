function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 158.101.1.100:42171",
        "SOCKS 69.174.54.32:11276",
        "SOCKS 172.86.114.5:1080",
        "SOCKS 186.246.31.197:9050",
        "SOCKS 174.138.165.214:36038",
        "SOCKS 167.99.3.26:5461",
        "SOCKS 185.248.138.22:1080",
        "SOCKS 183.45.77.254:1080",
        "SOCKS 157.85.64.237:1080",
        "SOCKS 188.127.247.6:1080",
        "SOCKS 69.174.54.222:14259",
        "SOCKS 31.76.40.187:1080",
        "SOCKS 217.211.110.50:1080",
        "SOCKS 123.253.63.35:1193",
        "SOCKS 222.129.32.188:57114",
        "SOCKS 117.72.44.206:7890",
        "SOCKS 124.41.204.50:1080",
        "SOCKS 47.91.115.179:9098",
        "SOCKS 69.174.54.146:11362",
        "SOCKS 89.43.133.169:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}