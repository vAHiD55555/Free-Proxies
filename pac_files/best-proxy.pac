function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 123.253.63.104:1114",
        "SOCKS 177.253.178.212:1080",
        "SOCKS 45.135.148.91:1080",
        "SOCKS 43.161.246.231:10808",
        "SOCKS 5.35.103.238:1080",
        "SOCKS 81.181.194.200:1080",
        "SOCKS 157.151.224.59:1080",
        "SOCKS 46.63.224.226:1080",
        "SOCKS 195.19.50.130:1080",
        "SOCKS 213.110.227.154:2080",
        "SOCKS 3.27.232.62:1081",
        "SOCKS 171.25.158.95:1080",
        "SOCKS 66.42.100.119:1080",
        "SOCKS 109.194.174.104:1080",
        "SOCKS 213.139.210.13:8888",
        "SOCKS 223.254.141.102:6603",
        "SOCKS 8.217.224.41:1081",
        "SOCKS 213.109.69.84:1080",
        "SOCKS 31.130.132.156:9050",
        "SOCKS 123.253.63.150:1179",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}