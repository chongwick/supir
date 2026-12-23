    -> { (303.20..908.1111).max(2) }.should.raise(TypeError)
    -> { (303.20...908.1111).max(2) }.should.raise(TypeError)

    -> { (['a']..['f']).max(2) }.should.raise(TypeError)
    -> { (['a']...['f']).max(2) }.should.raise(TypeError)

    -> { (Time.now..Time.now).max(2) }.should.raise(TypeError)
    -> { (Time.now...Time.now).max(2) }.should.raise(TypeError)
