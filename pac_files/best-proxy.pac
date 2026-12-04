function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 54.198.53.191:1080",
        "SOCKS 185.70.129.183:1080",
        "SOCKS 193.233.137.22:1080",
        "SOCKS 94.19.196.185:1080",
        "SOCKS 43.198.26.236:1080",
        "SOCKS 77.90.187.124:1080",
        "SOCKS 116.101.14.169:1119",
        "SOCKS 129.151.130.247:1111",
        "SOCKS 131.153.163.124:8012",
        "SOCKS 172.86.117.125:1080",
        "SOCKS 187.32.78.133:1080",
        "SOCKS 217.175.42.120:1080",
        "SOCKS 171.250.79.177:1080",
        "SOCKS 116.104.52.124:1081",
        "SOCKS 171.226.75.4:5307",
        "SOCKS 156.241.73.198:1080",
        "SOCKS 42.113.232.95:20001",
        "SOCKS 103.88.234.239:40004",
        "SOCKS 8.211.51.115:90",
        "SOCKS 213.87.10.138:10808",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}