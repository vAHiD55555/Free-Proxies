function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 47.238.111.246:7777",
        "SOCKS 45.74.31.50:17123",
        "SOCKS 174.138.165.203:62299",
        "SOCKS 43.204.117.249:8888",
        "SOCKS 45.74.31.30:4037",
        "SOCKS 220.121.193.144:1082",
        "SOCKS 88.99.88.27:1080",
        "SOCKS 116.97.240.124:1543",
        "SOCKS 65.108.20.203:1587",
        "SOCKS 138.3.218.141:54261",
        "SOCKS 89.213.118.234:9050",
        "SOCKS 185.211.100.212:1081",
        "SOCKS 168.144.72.32:1080",
        "SOCKS 94.183.236.9:1080",
        "SOCKS 144.126.203.139:10000",
        "SOCKS 94.102.124.87:8010",
        "SOCKS 77.90.187.124:1080",
        "SOCKS 144.31.255.9:1080",
        "SOCKS 69.164.244.200:1080",
        "SOCKS 113.128.33.60:53405",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}