function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 93.99.104.47:1080",
        "SOCKS 8.211.195.173:8889",
        "SOCKS 199.30.90.132:1080",
        "SOCKS 82.26.171.31:1081",
        "SOCKS 46.36.74.66:1080",
        "SOCKS 154.219.112.69:1080",
        "SOCKS 61.110.28.227:5555",
        "SOCKS 102.177.115.206:1080",
        "SOCKS 5.253.191.115:1080",
        "SOCKS 47.82.112.175:18080",
        "SOCKS 193.124.56.199:1080",
        "SOCKS 103.103.146.149:7080",
        "SOCKS 62.80.177.234:1080",
        "SOCKS 123.253.63.86:1164",
        "SOCKS 174.138.161.188:35688",
        "SOCKS 77.232.151.197:1080",
        "SOCKS 49.51.233.28:1080",
        "SOCKS 91.202.5.45:1080",
        "SOCKS 123.253.63.243:1085",
        "SOCKS 189.146.188.45:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}