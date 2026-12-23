  def expandarray_not_array(obj)
    a, = obj
    a
  end

  obj = Object.new
  def obj.method_missing(m, *args, &block)
    return [:not_array] if m == :to_ary
    super
  end

  expandarray_not_array(obj)
  expandarray_not_array(obj)
