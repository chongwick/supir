  f = 0
  1.times do
    begin
      f += 1
    ensure
      redo unless f > 2
    end
  end
