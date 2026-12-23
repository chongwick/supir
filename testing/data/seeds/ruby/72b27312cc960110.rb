  a = []
  1.times do
    begin
      begin
        redo
      ensure
        a << :d3
      end
    ensure
      a << :d2
      break
    end
  ensure
    a << :d1
  end
  a
