  def compiled(arg)
    if arg
      arg + 1
    else
      itself
      itself
    end
  end

  port = Ractor::Port.new
  ractor = Ractor.new port do |port|
    compiled(false)
    port << nil
    compiled(41)
  end

  tp = TracePoint.new(:line) { itself }
  port.receive
  tp.enable

  ractor.value
