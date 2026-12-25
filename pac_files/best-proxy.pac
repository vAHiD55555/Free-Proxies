function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"",
        "SOCKS <body>",
        "SOCKS <head>",
        "SOCKS "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">",
        "SOCKS <h3>Error 54113</h3>",
        "SOCKS </html>",
        "SOCKS </head>",
        "SOCKS <p>Varnish cache server</p>",
        "SOCKS <p>Backend.max_conn reached</p>",
        "SOCKS <?xml version="1.0" encoding="utf-8"?>",
        "SOCKS <title>503 Backend.max_conn reached</title>",
        "SOCKS <html>",
        "SOCKS </body>",
        "SOCKS <hr>",
        "SOCKS <h1>Error 503 Backend.max_conn reached</h1>",
        "SOCKS <p>Details: cache-hhr-khhr2060031-HHR 1798191529 317160915</p>",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}