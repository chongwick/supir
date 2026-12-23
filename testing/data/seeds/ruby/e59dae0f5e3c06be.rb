  obj = Object.new
  id = obj.object_id

  ObjectSpace.define_finalizer(obj, proc { |i| print(id == i) })
  nil
