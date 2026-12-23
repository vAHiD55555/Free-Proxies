function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 47.91.110.148:3129",
        "SOCKS 39.104.27.89:106",
        "SOCKS 91.193.125.119:1080",
        "SOCKS 185.26.120.216:1080",
        "SOCKS 187.87.196.70:1080:Brazil",
        "SOCKS 103.38.81.159:1080",
        "SOCKS 89.36.32.140:1080",
        "SOCKS 141.11.250.62:40001",
        "SOCKS 88.87.69.240:1080",
        "SOCKS 157.180.24.140:11286",
        "SOCKS 147.45.77.182:1080",
        "SOCKS 144.172.94.53:1081",
        "SOCKS 188.191.238.199:1080",
        "SOCKS 178.237.185.114:1080",
        "SOCKS 82.41.42.214:1080",
        "SOCKS 119.109.102.128:1080",
        "SOCKS 47.252.11.233:8080",
        "SOCKS 176.100.121.173:1080",
        "SOCKS 123.253.63.103:1187",
        "SOCKS 92.113.147.54:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}