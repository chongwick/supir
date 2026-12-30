def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
v2 = nil
def inner()
    v40 = [1]
    return v40
end
puts(method(:inner))
v2 = 10
def late_1(v7 = nil, v8 = nil, *)
    v12 = inner()
    return v12
    v24 = 0
    while true
        v22 = 0
        v22 = __ushr(v22, v7)
        for v46 in __values(v22)
            v46 = __php_try(:+, v46, method(:inner))
        end
        break unless __js_true(1)
        v22 = __ushr(v22, v7)
        return
        if __js_true(2)
            v16 = [1, 2]
            v40 = [1]
            v41 = { "a" => 2, v16 => v40 }
            for v43, v44 in __pairs(v41)
                puts(v43, v40)
            end
            next
            v48 = (v43 == 2)
            if v48
                next
            end
            return
        end
        v44 = (v44 + 1 rescue __num(v44) + 1)
    end
end
v16 = [1, 2]
v17 = v16.map(&method(:late_1))
puts(v17)
v20 = late_1(1)
puts(v20)
