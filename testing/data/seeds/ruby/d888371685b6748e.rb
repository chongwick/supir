  a = []
  1.times do
    begin
      next
    ensure
      a << :inner
    end
  ensure
    a << :outer
    break
  end
  a
