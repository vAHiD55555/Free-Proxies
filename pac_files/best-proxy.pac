function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 167.99.90.16:10000",
        "SOCKS 27.102.70.198:5555",
        "SOCKS 212.3.206.215:10800",
        "SOCKS 104.222.245.104:20111",
        "SOCKS 202.141.161.53:7891",
        "SOCKS 69.174.54.24:18293",
        "SOCKS 47.239.140.6:443",
        "SOCKS 188.242.11.249:9068",
        "SOCKS 163.128.140.37:1080",
        "SOCKS 92.240.202.32:1080",
        "SOCKS 108.61.160.231:1080",
        "SOCKS 193.58.122.90:10808",
        "SOCKS 144.24.111.128:1088",
        "SOCKS 43.110.40.117:8888",
        "SOCKS 145.220.227.164:8118",
        "SOCKS 5.255.109.35:1080",
        "SOCKS 47.116.126.57:1080",
        "SOCKS 172.233.38.34:1080",
        "SOCKS 62.164.177.145:3001",
        "SOCKS 199.30.90.132:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}