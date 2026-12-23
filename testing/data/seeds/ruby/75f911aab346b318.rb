      str = +"ああ"
      result = str.encode!("euc-jp", "utf-8")
      result.encoding.should.equal?(Encoding::EUC_JP)
      result.should.equal?(str)
