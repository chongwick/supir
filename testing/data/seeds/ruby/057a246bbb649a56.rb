  case 'test'
  when 'tes'
    :ng
  when /test/
    :ok
  else
    :ng
  end
