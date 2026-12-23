  def m
    $!
  end
  begin
    raise "FOO"
  rescue
    m()
  end
