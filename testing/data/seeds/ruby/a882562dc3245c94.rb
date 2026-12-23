def jittable_method
  str = "bar"

  old_obj_id = str.object_id
  uplus_str = +str

  uplus_str.object_id == old_obj_id
end
jittable_method
