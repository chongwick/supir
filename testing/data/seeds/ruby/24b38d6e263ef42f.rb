    -> { (303.20..908.1111).min(2) }.should.raise(TypeError)
    -> { (303.20...908.1111).min(2) }.should.raise(TypeError)

    -> { (['a']..['f']).min(2) }.should.raise(TypeError)
    -> { (['a']...['f']).min(2) }.should.raise(TypeError)

    -> { (Time.now..Time.now).min(2) }.should.raise(TypeError)
    -> { (Time.now...Time.now).min(2) }.should.raise(TypeError)
