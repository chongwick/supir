begin
    f1 = File.open(__FILE__)
    f2 = File.open(__FILE__)
    f1.binmode
    f1.reopen(f2)
    assert_not_operator(f1, :binmode?)
  ensure
    f2.close
    f1.close
end
