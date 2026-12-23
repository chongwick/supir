    pairs = [
      ["\a", '"\\a"'],
      ["\b", '"\\b"'],
      ["\t", '"\\t"'],
      ["\n", '"\\n"'],
      ["\v", '"\\v"'],
      ["\f", '"\\f"'],
      ["\r", '"\\r"'],
      ["\e", '"\\e"']
    ].map { |str, result| [str.encode('UTF-16LE'), result] }

    pairs.should be_computed_by(:inspect)
