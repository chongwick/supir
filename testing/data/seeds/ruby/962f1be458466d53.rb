  r = Ractor.new do
    self.object_id
  end
  ret = r.value
  ret == self.object_id
