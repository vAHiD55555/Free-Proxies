function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 93.118.160.1:1080",
        "SOCKS 217.69.222.174:1080",
        "SOCKS 192.3.196.141:1080",
        "SOCKS 123.253.63.212:1242",
        "SOCKS 140.245.104.198:10808",
        "SOCKS 91.237.241.106:1080",
        "SOCKS 222.252.11.60:1080",
        "SOCKS 60.13.42.157:1080",
        "SOCKS 193.168.172.108:1080",
        "SOCKS 212.73.134.234:7777",
        "SOCKS 171.235.41.148:5000",
        "SOCKS 103.182.22.85:9000",
        "SOCKS 213.142.159.108:11080",
        "SOCKS 45.150.33.190:11143",
        "SOCKS 163.5.215.52:1080",
        "SOCKS 123.253.63.148:1191",
        "SOCKS 49.82.52.118:8989",
        "SOCKS 195.133.92.11:1080",
        "SOCKS 177.253.252.44:1080",
        "SOCKS 216.9.224.173:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}