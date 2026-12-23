  begin
    raise "FOO"
  rescue
    $!
  end
