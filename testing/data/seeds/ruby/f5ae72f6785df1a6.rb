  begin
    catch {|t| throw t, :ok }
  rescue ArgumentError
    :ng
  end
