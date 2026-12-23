  r = Ractor.new 'ok' do |msg|
    msg
  end
  r.value
