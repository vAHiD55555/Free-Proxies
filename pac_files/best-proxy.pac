function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 69.174.54.218:13317",
        "SOCKS 27.69.71.254:1031",
        "SOCKS 72.223.61.88:1080",
        "SOCKS 23.94.115.20:40000",
        "SOCKS 69.174.54.164:13061",
        "SOCKS 2.29.110.194:1080",
        "SOCKS 84.42.102.18:1080",
        "SOCKS 91.185.45.252:1080",
        "SOCKS 221.225.48.99:8989",
        "SOCKS 5.175.245.72:1083",
        "SOCKS 217.171.85.178:1080",
        "SOCKS 154.26.128.121:1080",
        "SOCKS 67.205.161.254:9050",
        "SOCKS 83.237.52.226:1080",
        "SOCKS 174.138.165.204:38419",
        "SOCKS 217.25.229.244:2080",
        "SOCKS 195.216.241.115:7890",
        "SOCKS 45.145.12.40:1090",
        "SOCKS 185.121.133.244:1080",
        "SOCKS 5.101.231.178:10808",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}