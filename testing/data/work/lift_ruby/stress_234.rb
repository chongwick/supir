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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v24 = nil
v6 = nil
v21 = nil
v26 = nil
return
v13 = nil
v13 = (v13 + 2 rescue __php_op(:+, v13, 2))
v4 = [1, 2]
v7 = [3]
v8 = { v13 => v4, "b" => v7 }
Object.define_method(:f_43) do |*|
    v42 = nil
    v44 = ->(*) do
        v31 = (v26 | 2 rescue __js_op(:|, v26, 2))
        if __js_true(v31)
            return
        end
        return v42
    end
    v42 = 5
    v47 = v44.call()
    return v47
end
for v10, v11 in __pairs(v8)
    v18 = 1
    for v13 in __values(v18)
        v15 = (v13 == 2)
        if v15
            nxt_9 = true
            break
        end
        v13 = (v13 + 2 rescue __php_op(:+, v13, 2))
    end
    if nxt_9
        nxt_9 = false
        next
    end
    puts(v10, v13)
    while true
        while (v24 = __js_try(:<, (v21 = 0), (v6 = 3)))
            if __js_true(6)
                brk_22 = true
                break
            end
            v26 += 1
            redo
        end
        if brk_22
            brk_22 = false
            break
        end
        break unless v24
        v21 = (v21 + 1 rescue __num(v21) + 1)
        v26 = 0
        v18 = (v18 + 1 rescue __num(v18) + 1)
        return
    end
end
