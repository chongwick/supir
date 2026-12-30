def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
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
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
v5 = [1, 2, 3, 2]
v6 = nil
v7 = nil
v8 = ("A" * 65536)
v6, v7, *v8 = *v5
v21 = 0
v21 = (v21 - 1 rescue __num(v21) - 1)
v29 = v21
v7, v29 = *v5
v49 = nil
v62 = (v49 > ("A" * 65536))
if v62
    v60 = 2
    v65 = "only here"
end
puts(v6, v7, 4)
v43 = [1, 2]
v46 = [9223372036854775807]
v47 = { "a" => v43, "b" => v46 }
for v49, v50 in __pairs(v47)
    for v52 in __values(v50)
        v52 = __ushr(v52, false)
    end
    puts(2, "a")
end
v54 = (v52 == 2)
if v54
    v60 = 3
    while (v21 < 1 rescue __python_op(:<, v21, 1))
        if __python_true(10)
            break
        end
    end
end
