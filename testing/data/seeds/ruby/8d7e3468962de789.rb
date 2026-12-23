    md = 'haystack'.match(/(?<t>t(?<a>ack))/)
    -> { md['baz'] }.should.raise(IndexError, /baz/)
