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
v52 = nil
v4 = [v52, 2]
v7 = [3]
v8 = { "a" => v4, "b" => v7 }
for v10, v11 in __pairs(v8)
    if 5
        return
        v26 = 1
    end
    v45 = [1, 2]
    v13 = nil
    v13 = (v13 * v45 rescue __php_op(:*, v13, v45))
    puts(v10, v13)
    for v54 in __values(v26)
        v48 = [3]
        v49 = { "a" => v45, "b" => v48 }
        for v51, v52 in __pairs(v49)
            puts(v51, v54)
        end
        v54 = (v54 + 1 rescue __php_op(:+, v54, 1))
        redo
    end
end
v45 = [1, 2]
def fact_21(v23 = 5, *)
    v26 = nil
    v32 = nil
    v26 = (v23 % v32 rescue __php_op(:%, v23, v32))
    return v26
end
v23 = nil
v31 = (v23 - 1 rescue __php_op(:-, v23, 1))
v32 = fact_21(v31)
v15 = (v45 == v32)
if v15
    return
    for v13 in v11
        v13 = (v13 * v45 rescue __php_op(:*, v13, v45))
    end
end
v25 = (v23 <= 1 rescue __php_op(:<=, v23, 1))
v56 = (v54 == v25)
if v56
end
