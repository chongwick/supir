    "Koala".to_sym.should.equal? :Koala
    'cat'.to_sym.should.equal? :cat
    '@cat'.to_sym.should.equal? :@cat
    'cat and dog'.to_sym.should.equal? :"cat and dog"
    "abc=".to_sym.should.equal? :abc=
