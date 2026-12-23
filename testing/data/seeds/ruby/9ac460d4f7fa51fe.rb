    re = /([\s]*ABC)$/i
    (1..100).each do |n|
      text = "#{"0" * n}ABC"
      assert text.match?(re)
    end
