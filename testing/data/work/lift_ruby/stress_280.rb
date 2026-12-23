def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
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
def area(w:, h: 2)
    v22 = w
    v24 = h
    v25 = (v22 * v24)
    return v25
end
v4 = [1, 2]
v7 = [2]
v8 = { "a" => v4, "b" => v7 }
v13 = nil
v80 = 0
v80 = (v80 + 2 rescue __php_op(:+, v80, 2))
puts(v80)
v85 = nil
v15 = (v13 == v85)
if v15
    v71 = nil
    v73 = (v71 == 2)
    if v73
    end
    v29 = area(w: 3, h: 4)
    if __js_true(v29)
    end
end
for v10, v11 in __pairs(v8)
    v45 = ("A" * 65536)
    v64 = v45
    v45 = (v45 + 1 rescue __num(v45) + 1)
    for v13 in __values(v64)
        v13 = (v13 + 1 rescue __php_op(:+, v13, 1))
    end
    puts(v10, 0)
end
