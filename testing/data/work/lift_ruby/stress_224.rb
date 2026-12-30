def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
def hot_21(v22 = nil, v23 = nil, *)
    return Float::NAN
end
v22 = nil
v7 = [3]
v8 = { "a" => 1, v22 => v7 }
for v10, v11 in __pairs(v8)
    def run_45(*)
        v47 = 7
        return v47
    end
    puts(nil, nil)
    for v13, _ in __pairs(v11)
        v13 = (v13 + 1 rescue __php_op(:+, v13, 1))
        v33 = hot_21(Float::NAN, v8)
        puts(v33)
        v34 = nil
        v15 = (v34 ^ 2 rescue __php_op(:^, v34, 2))
        if __php_true(v15)
            brk_9 = true
            break
            nxt_9 = true
            break
        end
    end
    if brk_9
        brk_9 = false
        break
    end
    if nxt_9
        nxt_9 = false
        next
    end
end
