  ary = [false, true]
  case
  when false, false
  when false, *ary
    :ok
  else
    :ng
  end
