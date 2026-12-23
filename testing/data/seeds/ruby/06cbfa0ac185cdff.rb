  a = []
  for _ in [0]
    a << 0
    begin
      a << 1
      begin
        a << 2
        redo
      ensure
        a << 3
      end
    ensure
      a << 4
      break
    end
  end
  a
