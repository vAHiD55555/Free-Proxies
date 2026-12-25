function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS <?xml version="1.0" encoding="utf-8"?>",
        "SOCKS <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"",
        "SOCKS "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">",
        "SOCKS <html>",
        "SOCKS <head>",
        "SOCKS <title>503 Backend.max_conn reached</title>",
        "SOCKS </head>",
        "SOCKS <body>",
        "SOCKS <h1>Error 503 Backend.max_conn reached</h1>",
        "SOCKS <p>Backend.max_conn reached</p>",
        "SOCKS <h3>Error 54113</h3>",
        "SOCKS <p>Details: cache-hhr-khhr2060031-HHR 1798191529 317160915</p>",
        "SOCKS <hr>",
        "SOCKS <p>Varnish cache server</p>",
        "SOCKS </body>",
        "SOCKS </html>",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}