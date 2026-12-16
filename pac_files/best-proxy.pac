function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 207.57.123.131:9050",
        "SOCKS 223.111.182.16:1021",
        "SOCKS 64.83.43.226:5555",
        "SOCKS 23.150.4.29:1080",
        "SOCKS 195.133.26.196:1080",
        "SOCKS 95.220.43.30:1080",
        "SOCKS 51.20.103.24:1080",
        "SOCKS 212.115.59.74:1080",
        "SOCKS 38.147.162.108:1082",
        "SOCKS 103.126.174.223:1080",
        "SOCKS 113.20.13.208:1083",
        "SOCKS 148.251.68.232:8888",
        "SOCKS 119.141.145.64:10802",
        "SOCKS 5.104.207.131:1080",
        "SOCKS 148.230.244.96:1080",
        "SOCKS 213.238.180.143:8443",
        "SOCKS 217.154.198.2:1080",
        "SOCKS 193.233.49.169:1081",
        "SOCKS 8.213.157.143:1080",
        "SOCKS 209.250.236.82:10805",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}