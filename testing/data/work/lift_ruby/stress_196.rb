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
v4 = [Float::MAX, 2]
v7 = [2]
v8 = { "a" => v4, "b" => v7 }
for v10, v11 in __pairs(v8)
    for v13 in __values(v11)
        v13 = (v13.nil? ? 1 : v13)
        v15 = (v13 == Float::NAN)
        if v15
            def fact_49(v51 = 5, *)
                v54 = nil
                if __php_true((-Float::INFINITY))
                    v54 = Float::EPSILON
                else
                    v59 = (v51 - 1 rescue __php_op(:-, v51, 1))
                    v60 = fact_49(v59)
                    v54 = (v51 * v60 rescue __php_op(:*, v51, v60))
                    if __python_true(Float::NAN)
                    end
                end
                v11 = nil
                return v11
                return
            end
            nxt_9 = true
            break
        end
    end
    if nxt_9
        nxt_9 = false
        next
    end
    redo
    puts(v10, v7)
end
