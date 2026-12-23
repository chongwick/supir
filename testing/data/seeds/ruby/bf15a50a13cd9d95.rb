  catch do |t|
    begin
      throw t, 1
      2
    ensure
      3
    end
  end
