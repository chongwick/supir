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
return
v1 = 1
v21 = nil
v20 = [v1]
v9 = (v1.nil? ? v20 : v1)
if __php_true(v21)
    v18 = nil
    for v24 in __values(v18)
        break
        redo
        puts(v1)
    end
    v1 = 2
    v6 = "only here"
elsif __php_true(v9)
    v1 = 3
else
    v1 = 4
end
def gen_14(*)
    v16 = nil
    v18 = nil
    v21 = nil
end
puts(v6, v1)
