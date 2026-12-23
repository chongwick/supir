  $i = 0
  def m
    begin
      iter{
        return
      }
    ensure
      $i = 100
    end
  end

  def iter
    yield
  end
  m
  $i
