def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def gen_14(*)
    v16 = nil
    v18 = nil
    v21 = nil
end
v1 = 1
puts(v1, 1)
v13 = nil
v1 = 4
if __php_true(v1)
    v1 = 2
    v6 = "only here"
elsif __php_true(nil)
    v22 = gen_14()
    for v24 in __values(v22)
        puts(v13)
    end
end
v1 = false
