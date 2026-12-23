  case 'test'
  when 'tes'
    :ng
  when /te/
    :ng
  else
    :ok
  end
