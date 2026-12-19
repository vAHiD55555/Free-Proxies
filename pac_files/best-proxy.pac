function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 45.77.245.8:1080",
        "SOCKS 123.253.63.60:1281",
        "SOCKS 2.56.119.138:9080",
        "SOCKS 194.87.187.20:1080",
        "SOCKS 46.72.176.213:1080",
        "SOCKS 58.19.233.33:1080",
        "SOCKS 216.9.225.61:1080",
        "SOCKS 45.159.173.68:1080",
        "SOCKS 69.174.54.17:14483",
        "SOCKS 69.87.200.99:20034",
        "SOCKS 69.174.54.8:10000",
        "SOCKS 83.171.249.38:1080",
        "SOCKS 47.238.60.156:6379",
        "SOCKS 37.122.149.64:1080",
        "SOCKS 85.153.171.121:1080",
        "SOCKS 103.125.175.104:1080",
        "SOCKS 109.205.182.143:1088",
        "SOCKS 36.73.0.149:1080",
        "SOCKS 5.188.206.94:995",
        "SOCKS 194.163.129.217:40000",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}